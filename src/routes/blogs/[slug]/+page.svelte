<script>
    import './page.css';
    let { data } = $props();
    const blog = $derived(data.blog);
</script>

<svelte:head>
    <title>{blog.title} | techfluences</title>
</svelte:head>

<main class="article-page">
    <header class="article-header">
        <a href="/blogs" class="back-link">← Back to blogs</a>
        <a href="/" class="article-brand">✳ techfluences</a>
    </header>

    <div class="article-layout">
        <aside class="article-images">
            {#each blog.images as image}
                <img src={image} alt="Image for {blog.title}"/>
            {/each}
        </aside>

        <article class="article-content">
            <span class="article-category">{blog.category}</span>
            <h1>{blog.title}</h1>
            <p class="article-date">{blog.date}</p>
            <p class="article-intro">{blog.intro}</p>
            {#each blog.sections as section}
                <section class="article-section">
                    <h2>{section.heading}</h2>
                    {#each section.paragraphs as paragraph}
                        <p>{paragraph}</p>
                    {/each}
                </section>
            {/each}

            <a href="/blogs" class="article-back-bottom">
                ← Back to all blogs
            </a>
        </article>

    </div>
</main>