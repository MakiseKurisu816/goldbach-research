#!/bin/bash
set -e
j=$1
export OUT_DIR=shards1000 SHARD=$j
p=shards1000/marksplit6-o3200-n800-r97-s$j
ROW_OFFSET=3200 ROW_WINDOW=800 LIMIT=800 node goldbach-r82-marksplit-window.js > "$p.tmp"
mv "$p.tmp" "$p.json"
p=shards1000/markthree6-o100-n200-r97-s$j
OFFSET=100 LIMIT=200 node goldbach-r94-mark-three-offset.js > "$p.tmp"
mv "$p.tmp" "$p.json"
