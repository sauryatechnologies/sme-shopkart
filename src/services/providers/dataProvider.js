
import appConfig from '../../core/config/appConfig.js'
import staticDataProvider from './staticDataProvider.js'

const providers = {
  static: staticDataProvider,
}

const dataProvider = providers[appConfig.dataSource]

if (!dataProvider) {
  throw new Error(
    `Unsupported data source: "${appConfig.dataSource}". ` +
      'The configured data provider is not implemented yet.',
  )
}

export default dataProvider
