// Part1: Node Internals
// 1.mechanism in libuv that checks completed async operations and schedules 
// their callbacks to run on the Main Thread when the Call Stack is empty  

// 2.cross-platform C library that handles asynchronous I/O in Node.js through the Event Loop 
// (scheduling callbacks) and the Thread Pool (running background/blocking tasks like fs)  

// 3.V8 runs JS on the Main Thread, sends async tasks through Bindings to libuv (OS or Thread Pool),
// keeps running the rest of the code without waiting,
// and once finished, the Event Loop queues the callback to execute on the Main Thread.  

// 4.​Call Stack: Executes synchronous JS functions one by one on the Main Thread.
// ​Event Queue: Holds callbacks of finished async operations waiting to run.
// ​Event Loop: Moves ready callbacks from the Event Queue to the Call Stack whenever the Call Stack is empty.  

// 5.group of background threads in libuv (default size 4) used for heavy/blocking tasks
// like file system and some crypto operations.
// You set its size using UV_THREADPOOL_SIZE (e.g., UV_THREADPOOL_SIZE=8 node app.js).  


// 6.​Blocking: Waits for the operation to finish before moving to the next line, blocking the Main Thread (e.g., readFileSync).  
// ​Non-Blocking: Starts the operation in the background (libuv/OS) and lets the Main Thread continue immediately,
//  handling the result later via callback or await.
