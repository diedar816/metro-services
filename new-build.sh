#!/bin/sh
if [[ $(oc get bc | grep $1 | wc -l) -eq 0 ]];
then
    oc new-build --binary --name=$1 -l app=$1
    oc patch bc/$1 -p '{"spec":{"strategy":{"dockerStrategy": {"dockerfilePath":"Dockerfile"}}}}'
else
    echo "Builder Config existed"
fi
