mkdir -p src/{config,middlewares,utils,database,modules/{auth,users,roles}}

for d in src/modules/*(/); do
  touch $d/${d:t}.{controller,service,repository}.ts  
done