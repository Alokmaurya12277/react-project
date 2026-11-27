
// function throttle(fn, delay) {
//         let shouldWait = false;

//         return function (...arg) {
//             if (shouldWait) return
//             fn(...arg);
//             shouldWait = true

//             setTimeout(() => {
//                 shouldWait = false;
//             }, delay)
//         }
//     }

//     // TimesTamp based approach

//     function throttle(fn, delay) {
//         let lastExecuted = 0;

//         return function (...arg) {
//             const now = Date.now();


//             if (now - lastExecuted >= delay) {
//                 fn(...arg);
//                 lastExecuted = now
//             }
//         }
//     }