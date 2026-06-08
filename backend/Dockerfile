FROM node:18-alpine

# Set registry for faster installs in China
RUN npm config set registry https://registry.npmmirror.com

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./

RUN npm install --production

# Copy application source
COPY . .

# Create directory for wallpapers if not exists (for volume mapping later)
RUN mkdir -p public/wallpapers public/scenes

EXPOSE 8000

CMD ["node", "index.js"]
