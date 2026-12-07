<script>
    import { blogs } from '#lib/blogs.js';
    import './page.css';
</script>

<svelte:head>
    <title>Blogs</title>
    <meta name="description" content="blogs"/>
</svelte:head>

<main class="blogs-page">
    <div class="blogs-container">
        <header class="blogs-header">
            <div class="brand">
                    <a href="/" class="brand-home">
                        <div class="brand-icon">✳</div>
                        <div>
                            <h1>techfluences</h1>
                        </div>
                    </a>

                    <div class="brand-subtitle">
                        <p>adishree's blog →</p>
                        <a href="https://dasadishree.me" target="_blank" rel="noopener noreferrer">
                            see my personal site
                        </a>
                    </div>
            </div>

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