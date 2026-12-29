type NotFoundPageProps = {
  message?: string;
};

function NotFoundPage({
  message = "페이지를 찾을 수 없어요.",
}: NotFoundPageProps) {
  return <main className="pt-header text-center">{message}</main>;
}

export default NotFoundPage;