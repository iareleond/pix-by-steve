# Pix By Steve

Modern Gallery website for wedding, family, and corporate photography in Mossel Bay, Western Cape, South Africa.

The test site includes service pages, Q&A, an original camera-icon FAQ assistant, and a local enquiry brief builder. It contains labelled portfolio placeholders. Neither the assistant nor the enquiry forms sends messages or confirms bookings. No live AI model is connected.

## Public test site

https://iareleond.github.io/pix-by-steve/

Repository: https://github.com/iareleond/pix-by-steve

The repository and test website are public. The test website retains its preview labels and noindex metadata.

## Local preview

```sh
python3 pix-by-steve/build.py
python3 -m http.server 4187 --directory pix-by-steve/dist --bind 127.0.0.1
```

Visit http://127.0.0.1:4187.

## Testing and deployment

Pushes to `main` run JavaScript checks, assistant response checks, the static build, and a GitHub Pages deployment. The workflow can also be started manually. Enable GitHub Pages with **GitHub Actions** as the source.

The website remains a test preview with `noindex` metadata and crawler restrictions. These are indexing preferences, not access control: anyone with a publicly hosted URL can access it. Real photographs, logo, verified contact information, enquiry delivery, and production-domain configuration are required before launch.

See [website documentation](pix-by-steve/README.md) for editing, assistant behaviour, and launch requirements.
