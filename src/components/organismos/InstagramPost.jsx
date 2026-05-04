import PostHeader from "../molecules/PostHeader";
import PostActions from "../molecules/PostActions";

function InstagramPost() {
  return (
    <article className="instagram-post">
      <PostHeader />

      <section className="post-image">
        <span>1080 x 1080</span>
      </section>

      <PostActions />

      <section className="post-content">
        <p className="likes">♥ XXXXXX likes</p>

        <p>
          <strong>thisistheusersinstagramhandle</strong> Lorem ipsum dolor sit
          amet, consectetur adipisici
        </p>
      </section>
    </article>
  );
}

export default InstagramPost;
