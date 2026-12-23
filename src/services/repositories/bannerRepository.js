
import dataProvider from '../providers/dataProvider.js'

const bannerRepository = {
  async getAll() {
    return dataProvider.getBanners()
  },
}

export default bannerRepository
