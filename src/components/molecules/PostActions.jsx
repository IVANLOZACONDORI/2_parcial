import IconButton from "../atoms/IconButton";

function PostActions() {
  return (
    <div className="post-actions">
      <div>
        <IconButton icon="♡" />
        <IconButton icon="💬" />
      </div>

      <IconButton icon="•••" />
    </div>
  );
}

export default PostActions;
