import { useMemo } from "react";
import { useSearchParams } from "react-router";


export function useEventFilters() {
    const [searchParams, setSearchParams] = useSearchParams()

    const isPaidParams = searchParams.get("isPaid")
    const filters = useMemo (() => {
       return {
         format: searchParams.get("format") || "",
        isPaid:
            isPaidParams === "true" ? true: isPaidParams === "false"? false: "",
            category: searchParams.get("category") || "",
            search : searchParams.get("search") || ""
       }
    },[searchParams])

    function updateParams(updates) {
        const params = new URLSearchParams(searchParams);
        Object.entries(updates).forEach(([key, val]) => {
            if (val !== undefined && val !== "" && val !== null) {
                params.set(key, String(val))
            } else {
                params.delete(key)
            }
        })
        setSearchParams(params)
    }

    function apiQueryString() {
        const params = new URLSearchParams(searchParams)

        if (filters.format) {
            params.set("format", filters.format)
        }
        if (filters.isPaid !== "") {
            params.set("isPaid", String(filters.isPaid))
        }
        if (filters.category) {
            params.set("category", String(filters.category))
        }
        if (filters.search) {
            params.set("search", String(filters.search))
        }
        return params.toString()
    }

    return {
        apiQueryString,
        updateParams,
        searchParams,
        filters
    }
}