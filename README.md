# Spotify Sync Player

Esta es una aplicación web que permite escuchar música de Spotify y transferir la reproducción desde otro dispositivo (como un celular) a esta página web.

## Requisitos previos

1.  **Node.js**: Asegúrate de tener Node.js instalado.
2.  **Cuenta de Spotify Premium**: Necesaria para usar el Web Playback SDK.
3.  **Spotify Developer App**: Necesitas crear una aplicación en el Dashboard de Desarrolladores de Spotify.

## Configuración

1.  Ve a [Spotify Developer Dashboard](https://developer.spotify.com/dashboard/).
2.  Crea una nueva App.
3.  En la configuración de la App, añade `http://localhost:3000/callback` a los **Redirect URIs**.
4.  Copia el **Client ID** y el **Client Secret**.
5.  Crea un archivo `.env` en la raíz del proyecto (basado en `.env.example`) y pega tus credenciales:

    ```
    SPOTIFY_CLIENT_ID=tu_client_id
    SPOTIFY_CLIENT_SECRET=tu_client_secret
    ```

## Instalación

Instala las dependencias:

```bash
npm install
```

## Ejecución

Inicia el servidor:

```bash
node server.js
```

Abre tu navegador en `http://localhost:3000`.

## Uso

1.  Haz clic en "Login with Spotify".
2.  Autoriza la aplicación.
3.  Verás la interfaz del reproductor.
4.  Si estás reproduciendo música en otro dispositivo (ej. tu celular), verás el nombre de la canción en la pantalla.
5.  Haz clic en **"Listen Here (Transfer Playback)"** para pasar la música a esta página web.
