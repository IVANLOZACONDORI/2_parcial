import UserAvatar from "../atoms/UserAvatar";

function PostHeader() {
  return (
    <header className="post-header">
      <UserAvatar />
      <strong>thisistheusersinstagramhandle</strong>
      <span>2h</span>
    </header>
  );
}

export default PostHeader;
