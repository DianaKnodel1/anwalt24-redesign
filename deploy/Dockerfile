# syntax=docker/dockerfile:1
#
# Build recipe for a Lovable "TanStack Start" project on your own server.
# Works for both projects: anwalt24 (no backend) and Immo2Immo (needs a database).
#
# The build produces a plain Node.js server in .output/ that Nitro serves
# itself, including the images and other files from public/.

FROM node:22-bookworm-slim AS build
WORKDIR /app

# Use the official Bun binary rather than npm's optional-platform installer.
COPY --from=oven/bun:1 /usr/local/bin/bun /usr/local/bin/bun

# Both projects lock their dependencies with bun.
COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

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
