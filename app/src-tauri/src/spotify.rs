use std::sync::Arc;
use librespot::core::{authentication::Credentials, cache::Cache, config::SessionConfig, session::Session, SpotifyUri};
use librespot::playback::{audio_backend, config::{AudioFormat, PlayerConfig}, mixer::NoOpVolume, player::Player};
use tokio::sync::Mutex;

// Login da reproducao usa o client id do proprio librespot (exigido pelo servidor de audio).
// O client id do app (spotify.json) fica para a Web API: capas, playlists, busca.
const LIBRESPOT_CLIENT_ID: &str = "65b708073fc0480ea92a077233ca87bd";
const LIBRESPOT_REDIRECT: &str = "http://127.0.0.1:8898/login";

struct Diario;
impl log::Log for Diario {
    fn enabled(&self, m: &log::Metadata) -> bool { m.level() <= log::Level::Info }
    fn log(&self, r: &log::Record) { if self.enabled(r.metadata()) { diario(&format!("[{}] {}: {}", r.level(), r.target(), r.args())); } }
    fn flush(&self) {}
}
static DIARIO: Diario = Diario;
pub fn diario(msg: &str) {
    use std::io::Write;
    let p = dirs_base().join("PlayerRetro"); let _ = std::fs::create_dir_all(&p);
    if let Ok(mut f) = std::fs::OpenOptions::new().create(true).append(true).open(p.join("player.log")) {
        let s = std::time::SystemTime::now().duration_since(std::time::UNIX_EPOCH).map(|d| d.as_secs()).unwrap_or(0);
        let _ = writeln!(f, "{} {}", s, msg);
    }
}

pub struct Estado { pub player: Mutex<Option<Arc<Player>>>, pub sessao: Mutex<Option<Session>>, pub web: Mutex<Option<(String, std::time::Instant)>> }

fn cache() -> Option<Cache> {
    let base = dirs_base().join("PlayerRetro");
    Cache::new(Some(base.clone()), None, Some(base.join("audio")), Some(2_000_000_000)).ok()
}
fn dirs_base() -> std::path::PathBuf {
    std::env::var("APPDATA").map(Into::into).unwrap_or_else(|_| std::env::temp_dir())
}

#[tauri::command]
pub async fn spotify_login(estado: tauri::State<'_, Estado>) -> Result<String, String> {
    if let Some(s) = estado.sessao.lock().await.as_ref() { if estado.player.lock().await.is_some() { return Ok(s.username()); } }
    let _ = log::set_logger(&DIARIO).map(|()| log::set_max_level(log::LevelFilter::Info));
    diario("login iniciado");
    let cache = cache();
    let creds = match cache.as_ref().and_then(|c| c.credentials()) {
        Some(c) => c,
        None => {
            let token = tokio::task::spawn_blocking(|| {
                librespot_oauth::OAuthClientBuilder::new(LIBRESPOT_CLIENT_ID, LIBRESPOT_REDIRECT, vec!["streaming"])
                    .open_in_browser()
                    .build().map_err(|e| e.to_string())?
                    .get_access_token().map_err(|e| e.to_string())
            }).await.map_err(|e| e.to_string())??;
            Credentials::with_access_token(token.access_token)
        }
    };
    let session = Session::new(SessionConfig::default(), cache);
    session.connect(creds, true).await.map_err(|e| { diario(&format!("ERRO conexao: {}", e)); e.to_string() })?;
    let usuario = session.username();
    *estado.sessao.lock().await = Some(session.clone());
    let backend = audio_backend::find(None).ok_or("sem saida de audio")?;
    let player = Player::new(PlayerConfig::default(), session, Box::new(NoOpVolume), move || backend(None, AudioFormat::default()));
    let mut ev = player.get_player_event_channel();
    tokio::spawn(async move { while let Some(e) = ev.recv().await { diario(&format!("evento: {:?}", e)); } });
    diario(&format!("player pronto, usuario {}", usuario));
    *estado.player.lock().await = Some(player);
    Ok(usuario)
}

#[tauri::command]
pub async fn spotify_tocar(uri: String, estado: tauri::State<'_, Estado>) -> Result<(), String> {
    let g = estado.player.lock().await;
    let p = g.as_ref().ok_or("faca login primeiro")?;
    diario(&format!("tocar {}", uri));
    let id = SpotifyUri::from_uri(&uri).map_err(|e| { diario(&format!("ERRO uri: {}", e)); e.to_string() })?;
    p.load(id, true, 0);
    Ok(())
}

#[tauri::command]
pub async fn spotify_pausar(estado: tauri::State<'_, Estado>) -> Result<(), String> {
    if let Some(p) = estado.player.lock().await.as_ref() { p.pause(); } Ok(())
}
#[tauri::command]
pub async fn spotify_continuar(estado: tauri::State<'_, Estado>) -> Result<(), String> {
    if let Some(p) = estado.player.lock().await.as_ref() { p.play(); } Ok(())
}

const APP_CONF: &str = include_str!("../spotify.json");
fn app_cliente() -> Result<librespot_oauth::OAuthClient, String> {
    let c: serde_json::Value = serde_json::from_str(APP_CONF.trim_start_matches('\u{feff}')).map_err(|e| e.to_string())?;
    let id = c["client_id"].as_str().ok_or("client_id ausente")?.to_string();
    let red = c["redirect_uri"].as_str().ok_or("redirect_uri ausente")?.to_string();
    let esc: Vec<&str> = c["scopes"].as_str().unwrap_or("").split_whitespace().collect();
    librespot_oauth::OAuthClientBuilder::new(&id, &red, esc).open_in_browser().build().map_err(|e| e.to_string())
}
fn arq_refresh() -> std::path::PathBuf { dirs_base().join("PlayerRetro").join("web_refresh.txt") }
async fn token_web(estado: &Estado) -> Result<String, String> {
    let mut g = estado.web.lock().await;
    if let Some((t, exp)) = g.as_ref() { if *exp > std::time::Instant::now() + std::time::Duration::from_secs(60) { return Ok(t.clone()); } }
    let salvo = std::fs::read_to_string(arq_refresh()).ok().map(|s| s.trim().to_string()).filter(|s| !s.is_empty());
    let tok = tokio::task::spawn_blocking(move || -> Result<librespot_oauth::OAuthToken, String> {
        let cli = app_cliente()?;
        if let Some(r) = salvo { match cli.refresh_token(&r) { Ok(t) => return Ok(t), Err(_) => { let _ = std::fs::remove_file(arq_refresh()); } } }
        cli.get_access_token().map_err(|e| format!("Autorizacao do Spotify falhou: {}", e))
    }).await.map_err(|e| e.to_string())??;
    let _ = std::fs::create_dir_all(dirs_base().join("PlayerRetro"));
    let _ = std::fs::write(arq_refresh(), &tok.refresh_token);
    *g = Some((tok.access_token.clone(), tok.expires_at));
    Ok(tok.access_token)
}

#[tauri::command]
pub async fn spotify_api(caminho: String, estado: tauri::State<'_, Estado>) -> Result<serde_json::Value, String> {
    let token = token_web(&estado).await?;
    let url = if caminho.starts_with("https://") { caminho } else { format!("https://api.spotify.com/v1{}", caminho) };
    if !url.starts_with("https://api.spotify.com/") { return Err("endereco invalido".into()); }
    let r = reqwest::Client::new().get(&url).bearer_auth(&token).send().await.map_err(|e| e.to_string())?;
    let st = r.status();
    let txt = r.text().await.unwrap_or_default();
    if st.as_u16() == 401 || st.as_u16() == 403 { *estado.web.lock().await = None; let _ = std::fs::remove_file(arq_refresh()); }
    let corpo = if txt.trim().is_empty() { "(resposta vazia)".to_string() } else { txt.chars().take(400).collect() };
    if !st.is_success() { return Err(format!("Spotify respondeu {}: {}", st.as_u16(), corpo)); }
    serde_json::from_str(&txt).map_err(|_| format!("Spotify respondeu {} sem dados: {}", st.as_u16(), corpo))
}
