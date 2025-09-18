# Redis
In normal flow there are problems of
-- Requery
-- response time is more
redis solves this, It is in memory database it means your ram which is very fast
on first database query of something it stores in cache next time data is taken from the cache by redis
that measn redis is used in caching, Redis is very fast
Install it using ioredis
we run redis on docker
docker ps to see running containers
copy id
docker   exec -it id bash to come isinde
container
Redis String
set name name
get name
convention:
entity: id value
redis is used for that things which can be change

like
set user: 1 Utkarsh
set user: 2 hi
mget is used to get all messages
mget user:1 user:2 same goes for
mset

# Increment
set count 1
incr count
decr count

# Lists
lpop key-name value
rpop key-name value
to push use lpush or rpush key-name value
llen key-name to get length, it is also used in stacks

Blocking mode
in this when the arr has no elements then it basically wait for the pushing of the items till the our given time
blpop key-name time like 10
to read the lists we use
lrange messages 0 1 // that means from 0 to 1 index
del messages
KEYS:user:* // key starts with user

# SET
sadd key-name values
srem key-name values
sismember

# Redis Streams - A message broker like kafka and rabbitmq
-- Used for Event sourcing sensor monitoring notifications
that means tracking user actions

🔹 1. XADD → Stream me message add karna

Kaam: Stream ke andar ek naya record insert karta hai.

Redis automatically har record ko ek unique ID deta hai (timestamp-sequence).

Har record ek chhoti si mini-JSON jaisa hota hai (fields + values).

👉 Example:

XADD mystream * user "utkarsh" age "22"


Ye ek naya entry mystream stream me add karega.

🔹 2. XLEN → Stream length nikalna

Kaam: Ye batata hai ki us stream me total kitne messages abhi tak store hain.

Jaise array ka .length hota hai, waise hi stream ka size check karne ke liye.

👉 Example:

XLEN mystream


Output: 5 (matlab 5 messages stored hain).

🔹 3. XRANGE → Stream se messages read karna

Kaam: Stream ke andar jo messages hain, unhe ID range ke basis pe nikalta hai.

- = sabse pehle se

+ = sabse last tak

👉 Example:

XRANGE mystream - +


Ye stream ke saare messages de dega (oldest to newest order).

👉 Limited messages nikalna:

XRANGE mystream - + COUNT 2


Sirf 2 messages fetch karega.

🔹 Pub/Sub Kya Hota Hai?

Pub/Sub ek messaging system hai jisme:

Publisher = message bhejta hai ek channel pe.

Subscriber = us channel ko listen karta hai aur turant message receive kar leta hai.

Redis isme message ko store nahi karta. Agar subscriber us time online hai to message milega, warna miss ho jayega.
SUBSCRIBE news // 👉 Ab ye client news channel ke saare naye messages sun raha hai.
PUBLISH news hi // 👉 Jo bhi clients news channel pe subscribed hain, sabko "Hello World!" message turant mil jaayega.