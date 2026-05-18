import { Helmet } from 'react-helmet-async'
import { APP_NAME } from '../../utils/constants'

const Seo = ({ title, description }) => (
  <Helmet>
    <title>{title ? `${title} | ${APP_NAME}` : APP_NAME}</title>
    <meta
      name="description"
      content={description || 'Premium photography, videography and creative production website.'}
    />
  </Helmet>
)

export default Seo
