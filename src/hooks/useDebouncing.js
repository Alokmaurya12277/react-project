
  // Debouncing

import { useEffect, useState } from "react";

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