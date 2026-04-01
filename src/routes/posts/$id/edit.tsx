import { createFileRoute, Router, useParams } from '@tanstack/react-router'

export const Route = createFileRoute('/posts/$id/edit')({
  component: RouteComponent,
})

function RouteComponent() {
  const { id } = Route.useParams()
  return <div>Hello "/posts/{id}/edit"!</div>
}
