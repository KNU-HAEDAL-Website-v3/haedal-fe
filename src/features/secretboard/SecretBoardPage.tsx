export default function SecretBoardPage() {

    const posts: never[] = []


    return (
        <section>
            <h1>옹달샘</h1>

            <div>
                <button type="button">전체</button>
                <button type="button">자유</button>
                <button type="button">제안</button>
                <button type="button">질문</button>
                <button type="button">+ 이야기 쓰기</button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
                {posts.map((post) => (
                    <article key={post.id} style={{ border: '1px solid #ccc' }}>
                        <small>{post.category}</small>
                        <h2>{post.title}</h2>
                    </article>
                ))}
            </div>

            <button type="button" aria-current="page">1</button>

        </section>
    )
}

