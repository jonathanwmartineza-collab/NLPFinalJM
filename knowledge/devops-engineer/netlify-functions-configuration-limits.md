# Netlify Functions configuration: limits, paths, regions and runtime

- Source: Configuration for functions — https://docs.netlify.com/build/functions/configuration/ (accessed 2026-11-30)
- Publisher: Netlify
- Licence: proprietary (publisher's terms) · Copy in repo: link only

Why this matters for devops-engineer: "my function times out" and "my function returns 413 or fails on large uploads" are answered by the fixed limits on this page, and routing questions by the path options in a function's config export.

## Key facts
- Netlify synchronous functions have a 60-second execution limit, scheduled functions 30 seconds and background functions 15 minutes, and none of these limits can be changed.
- Netlify functions default to 1024 MB of memory and the cmh region (US East, Ohio); sites created before October 4, 2023 may have a different default region.
- Netlify function payload limits are 6 MB for buffered requests and responses, 20 MB for streamed responses and 256 KB for background functions.
- Binary payloads to a Netlify function, such as image uploads, are Base64-encoded with about 30 percent overhead, which effectively limits binary requests to about 4.5 MB.
- A Netlify function's default URL is the site domain followed by /.netlify/functions/ and the function name; setting path in the function's config makes it available only at that path.
- Netlify function paths use URLPattern syntax, can be a list, and named groups such as :sku appear on context.params; excludedPath values must start with a slash.
- Setting preferStatic: true in a Netlify function's config lets an existing static file win over the function for the same path; by default the function runs for every request to its paths.
- Netlify function region selection is available on Pro and Enterprise plans, applies after a redeploy, and each function runs in exactly one region with no multi-region routing.
- Netlify function memory (1024 to 4096 MB) or vCPU (0.5 to 2.0) can be raised only on credit-based Pro and Enterprise plans, and billing scales linearly with the size.
- Netlify Node.js functions deployed since May 15, 2023 use the same Node.js version as the build when it is a valid AWS Lambda runtime, otherwise they fall back to Node.js 24.
- The Netlify variable AWS_LAMBDA_JS_RUNTIME (for example nodejs24.x) overrides the function runtime and must be set in the UI, CLI or API, not in netlify.toml.
- Netlify function files ending in .mjs or .mts are always ES modules, .cjs or .cts always CommonJS, and .js or .ts follow the type field of the nearest package.json.
- The Netlify functions directory defaults to netlify/functions under the base directory, can be changed with directory under [functions] in netlify.toml, and should sit outside the publish directory.
- Netlify JavaScript functions are bundled with node_bundler = "esbuild", with external_node_modules and included_files available under [functions] in netlify.toml.

## How to apply it here
- For an AI chat function, stream the answer: a buffered response must finish within 60 seconds, and streaming also raises the response size limit to 20 MB.
- Long jobs belong in a background function (15 minutes) that responds at once, not in a synchronous function.
- A purely static site has no functions directory and none of these limits apply.
