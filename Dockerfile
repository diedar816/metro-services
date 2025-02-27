# Stage 1: Build Stage
FROM node:18-alpine AS builder

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN npm run build

# Stage 2: Runtime Stage
FROM alpine:3.19 # or 3.20 or 3.22

# Install Oracle Instant Client (simplified - adjust as needed)
RUN apk update && apk add --no-cache libaio1 unzip wget

WORKDIR /instantclient
RUN wget https://download.oracle.com/otn_software/linux/instantclient/instantclient-basiclite-linuxx64.zip \
    && unzip instantclient-basiclite-linuxx64.zip \
    && rm instantclient-basiclite-linuxx64.zip \
    && rm -f *jdbc* *occi* *mysql* *README *jar uidrvci genezi adrci \
    && echo /instantclient/instantclient* > /etc/ld.so.conf.d/oracle-instantclient.conf \
    && ldconfig

# Set environment variables
ENV LD_LIBRARY_PATH=/instantclient/instantclient*
ENV TZ='America/Bogota'
ENV PORT=8086

EXPOSE 8086

WORKDIR /app

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./

CMD ["node", "dist/main"]