import { useLoading } from '../../context/LoadingContext'
import LoadingScreen from './LoadingScreen'

export default function LoadingScreenWrapper() {
  const { isLoading, percent } = useLoading()
  if (!isLoading) return null
  return <LoadingScreen percent={percent} />
}
