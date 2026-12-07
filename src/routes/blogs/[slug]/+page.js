import { blogs } from '#lib/blogs.js';
import { error } from '@sveltejs/kit';

/** @param {{ params: { slug: string } }} event */
export function load({ params }) {
    const blog = blogs.find((item) => item.slug === params.slug);
    
    if(!blog){
        error(404, 'Blog not found');
    }
    
    return{ blog };
}