import webview

from backend.app import ChronosAPI

def main():
    api = ChronosAPI()

    window = webview.create_window(
        title = "ChronosCT TKD",
        url = "frontend/index.html",
        js_api = api,
        width = 1100,
        height = 700,
        min_size = (800, 550),
        resizable = True,
        background_color = "#101522"
    )

    webview.start(debug=True)


if __name__ == "__main__":
    main()