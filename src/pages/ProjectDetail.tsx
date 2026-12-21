import { Navigate, useParams } from 'react-router-dom'
import { projects } from '../data/projects'
import JJAIYADetail from './JJAIYADetail'

export default function ProjectDetail() {
    const { id } = useParams()
    const project = projects.find(item => item.id === id)
    if (!project) return <Navigate to="/404" replace />
    if (project.id === 'jjaiya') return <JJAIYADetail />
    return <Navigate to="/" replace state={{ scrollTo: project.id }} />
}
