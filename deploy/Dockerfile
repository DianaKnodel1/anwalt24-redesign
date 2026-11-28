# syntax=docker/dockerfile:1
#
# Build recipe for a Lovable "TanStack Start" project on your own server.
# Works for both projects: anwalt24 (no backend) and Immo2Immo (needs a database).
#
# The build produces a plain Node.js server in .output/ that Nitro serves
# itself, including the images and other files from public/.

FROM node:22-bookworm-slim AS build
WORKDIR /app

# npm 10 bundled with Node 22 can crash resolving peer dependencies (edgesOut).
# npm 11 includes the resolver fix and remains compatible with Node 22.
RUN npm install --global npm@11 --no-audit --no-fund

# Use npm on the VPS: Bun requires SSE4.2, which older virtual CPUs lack.
# npm does not consume bun.lock; package.json governs this deployment install.
# Include optional packages because Vite's native tooling needs them.
COPY package.json ./
RUN npm install --include=optional --no-audit --no-fund

COPY . .

# Values baked into the browser bundle. Only Immo2Immo needs them;
# anwalt24 builds fine with the empty defaults.
ARG VITE_SUPABASE_URL=""
ARG VITE_SUPABASE_PUBLISHABLE_KEY=""
ENV VITE_SUPABASE_URL=$VITE_SUPABASE_URL
ENV VITE_SUPABASE_PUBLISHABLE_KEY=$VITE_SUPABASE_PUBLISHABLE_KEY

# Build for a plain Node server instead of Lovable's Cloudflare target.
ENV NITRO_PRESET=node-server
RUN npm run build

FROM node:22-bookworm-slim AS runtime
WORKDIR /app
ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000
COPY --from=build /app/.output ./.output
EXPOSE 3000
CMD ["node", ".output/server/index.mjs"]
