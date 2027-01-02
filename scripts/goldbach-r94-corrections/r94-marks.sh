#!/bin/bash
set -e
j=$1
export OUT_DIR=shards1000 SHARD=$j
p=shards1000/marksplit6-o2400-n800-r94-s$j
ROW_OFFSET=2400 ROW_WINDOW=800 LIMIT=800 node goldbach-r82-marksplit-window.js > "$p.tmp"
mv "$p.tmp" "$p.json"
p=shards1000/markthree6-o0-n100-r94-s$j
OFFSET=0 LIMIT=100 node goldbach-r94-mark-three-offset.js > "$p.tmp"
mv "$p.tmp" "$p.json"
