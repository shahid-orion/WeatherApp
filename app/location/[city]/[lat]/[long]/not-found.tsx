import NotFoundView from '@/components/NotFoundView'

export default function LocationNotFound() {
  return (
    <NotFoundView
      title="Location not found"
      description="The coordinates provided for this location are invalid or out of range. Choose a city from the home page to view its forecast."
    />
  )
}
