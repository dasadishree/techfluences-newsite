<script>
    let { data } = $props();
    let { blog } = $derived(data);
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
            {#each blog.images as image, i}
                <img src={image} alt="Image {i + 1} for {blog.title}"/>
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

<style>
    .article-page{
        min-height: 100vh;
        background: #b7d2fa;
        padding: 30px 6%;
        box-sizing: border-box;
        font-family: 'Instrument Sans', sans-serif;

    }
    .article-header{
        max-width: 1250px;
        margin: 0 auto 22px;
        display: flex;
        justify-content: space-between;
        align-items: center;
    }
    .back-link,
    .article-brand{
        color: #0877b9;
        text-decoration: none;
        font-weight: 700;
    }
    .article-brand{
        font-size: 22px;
    }
    .article-layout{
        max-width: 1250px;
        margin: auto;
        display: grid;
        grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.15fr);
        gap: 25px;
        align-items: start;
    }
    .article-images{
        display: flex;
        flex-direction: column;
        gap: 18px;
    }
    .article-images img{
        display: block;
        width: 100%;
        border-radius: 12px;
        object-fit: cover;
    }
    .article-content{
        background: #fffefa;
        border-radius: 15px;
        padding: 38px;
        line-height: 1.8;
    }
    .article-category{
        color: #0877b9;
        font-size: 12px;
        font-weight: 800;
        letter-spacing: 2px;
        text-transform: uppercase;
    }
    .article-content h1{
        font-size: clamp(30px, 4vw, 48px);
        line-height: 1.12;
    }
</style>