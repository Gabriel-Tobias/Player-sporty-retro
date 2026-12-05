mod spotify;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .manage(spotify::Estado { player: tokio::sync::Mutex::new(None), sessao: tokio::sync::Mutex::new(None), web: tokio::sync::Mutex::new(None) })
        .invoke_handler(tauri::generate_handler![spotify::spotify_login, spotify::spotify_tocar, spotify::spotify_pausar, spotify::spotify_continuar, spotify::spotify_api])
        .run(tauri::generate_context!())
        .expect("erro ao iniciar o Player Retro");
}


