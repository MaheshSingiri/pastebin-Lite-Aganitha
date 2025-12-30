
export default async function Page({ params }: any) {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/pastes/${params.id}`);
  if (!res.ok) return <h1>404 - Not Found</h1>;
  const data = await res.json();
  return <pre>{data.content}</pre>;
}
