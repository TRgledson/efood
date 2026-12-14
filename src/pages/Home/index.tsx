import ProductsList from '../../components/ProductsList'
import Header from '../../components/Header'
import { useGetRestaurantsQuery } from '../../services/api'

const Home = () => {
  const { data: restaurant, isLoading: isLoadingRestaurant } =
    useGetRestaurantsQuery()

  return (
    <>
      <Header $variant="block" />
      <ProductsList
        isLoading={isLoadingRestaurant}
        $grid="home"
        options={restaurant}
        background="white"
      />
    </>
  )
}

export default Home
