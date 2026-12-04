node js depends on more than one component most important 1 is
(Libuv(threadpool (4 threads )) + V8 )

1. Operations handled by Libuv (threadpool)
   a. Cryptography (crypto)
   b. DNS lookup (dns)
   c. Compression (zlib)
   d. Async file system operations (fs)

2. Operations handled by OS (Operating system) threads
   a. Networking (setup server -> send or recieve)

3. Operations handled by Main thread (Event loop)
   //callbacks
   a. Timers
   b. I/O operations (Networking, fs)
   c. setImmediate
   d. process.nextTick
   e. Promises (microTasks)

---

1. Top level code get executed
2. Register callbacks
3. start loop (event loop) >>> Main thread
   a. phase 1: Timers [()=>{},()=>{}]
   b. phase 2: I/O operations [()=>{},()=>{}]
   c. phase 3: setImmediate [()=>{}]
   d. phase 4: close events
   happens after each one of the 4 phases if exists - Microtask queue (Promises) - process.nextTick()
