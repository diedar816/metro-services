FROM buildpack-deps:bullseye

RUN apt-get update && \
    apt-get install -y curl gnupg2 && \
    curl -sL https://deb.nodesource.com/setup_18.x | bash -
RUN apt-get install -y nodejs

WORKDIR /home/backend
# COPY ./  ./
COPY package*.json ./
#COPY --chown=1001:0  ./libs/phantomjs-2.1.1-linux-x86_64.tar.bz2 ./
#COPY ./libs/phantomjs-2.1.1-linux-x86_64.tar.bz2 ./
ENV LD_LIBRARY_PATH=/home/backend/app/instantclient
ENV TZ='America/Bogota'
ENV PORT=8086
EXPOSE 8086/tcp
RUN echo "nameserver 10.1.7.215" > /etc/resolv.conf
RUN apt-get update && apt-get install -y apt-transport-https
RUN        apt-get update && apt-get install -y libaio1 wget unzip \
            && wget https://download.oracle.com/otn_software/linux/instantclient/instantclient-basiclite-linuxx64.zip \
            && unzip instantclient-basiclite-linuxx64.zip \
            && rm -f instantclient-basiclite-linuxx64.zip \
            && cd /home/backend/instantclient* \
            && rm -f *jdbc* *occi* *mysql* *README *jar uidrvci genezi adrci \
            && echo /home/backend/instantclient* > /etc/ld.so.conf.d/oracle-instantclient.conf \
            && ldconfig
#RUN tar xvjf phantomjs-2.1.1-linux-x86_64.tar.bz2 -C /usr/local/share/ && ln -s /usr/local/share/phantomjs-2.1.1-linux-x86_64/bin/phantomjs /usr/local/bin/
RUN npm install --force
COPY . .
RUN npm run build
CMD /bin/bash -c "node dist/main"

