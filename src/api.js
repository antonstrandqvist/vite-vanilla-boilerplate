import { renderError, handelLoading } from "./render";
export async function fetchImage() {
    handelLoading(true);
    try {
        const res = await fetch(`https://image-feed-api.vercel.app/api/images`)
        if(!res.ok) throw new Error('Failed to fetch')
        const data = await res.json();
        handelLoading(false);
        return data;
    } catch (err) {
       renderError(err);
    }
}