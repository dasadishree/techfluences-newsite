<script>
    import { blogs } from '$lib/blogs.js';
    import './page.css';
</script>

<svelte:head>
    <title>Blogs</title>
    <meta name="description" content="blogs"/>
</svelte:head>

<main class="blogs-page">
    <div class="blogs-container">
        <header class="blogs-container">
            <a href="/" class="brand">
                <span class="brand-icon">✳</span>
                <span>
                    <strong>techfluences</strong>
                    <small>adishree's blogs</small>
                </span>
            </a>

            <h1>BLOGS</h1>
        </header>

        <section class="blogs-grid">
            {#each blogs as blog}
                <a class="blog-card" href="/blogs/{blog.slug}">
                    <img src={blog.coverImage} alt={blog.title}/>
                    <div class="blog-overlay">
                        <span class="blog-category">{blog.category}</span>
                        <h2>{blog.title}</h2>
                        <span class="card-arrow">↗</span>
                    </div>
                </a>
            {/each}
        </section>
        
    </div>
</main>