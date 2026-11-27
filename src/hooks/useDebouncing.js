
  // Debouncing

import { useEffect, useState } from "react";

    // function searchEvent (query){
    //     console.log("searching..." , query);

    // }

    // function debounce(fn,delay){
    //     let timer;
    //     return function abc(...argu){
    //         clearTimeout(timer)

    //         timer = setTimeout(() => {
    //             fn(...argu)
    //         }, delay);
    //     }
    // }

    // const debouncedSearch = debounce(searchEvent,350)
    // debouncedSearch("re")

    export function useDebounce(value,delay = 350){
         const [debounceValue,setDebounceValue] = useState(value)

         useEffect(() =>{
          const timer = setTimeout(() => {
            setDebounceValue(value)
          }, delay);

          return () => {
            clearTimeout(timer)
          }
         },[value,delay])

         return debounceValue
    }