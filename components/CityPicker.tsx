'use client'

import React, { useMemo, useState } from 'react'
import { Country, City } from 'country-state-city'
import Select from 'react-select'
import { useRouter } from 'next/navigation'
import { Globe } from 'lucide-react'

type Option = {
  value: {
    latitude: string
    longitude: string
    isoCode: string
  }
  label: string
} | null

type CityOption = {
  value: {
    latitude: string
    longitude: string
    countryCode: string
    name: string
    stateCode: string
  }
  label: string
} | null

const countryOptions = Country.getAllCountries().map((country) => ({
  value: {
    latitude: country.latitude,
    longitude: country.longitude,
    isoCode: country.isoCode,
  },
  label: country.name,
}))

const CityPicker = () => {
  const [selectedCountry, setSelectedCountry] = useState<Option>(null)
  const [selectedCity, setSelectedCity] = useState<CityOption>(null)
  const router = useRouter()

  const cityOptions = useMemo(() => {
    if (!selectedCountry) return []
    const cities = City.getCitiesOfCountry(selectedCountry.value.isoCode) ?? []
    return cities
      .filter((city) => Boolean(city.latitude && city.longitude))
      .map((city) => ({
        value: {
          latitude: city.latitude as string,
          longitude: city.longitude as string,
          countryCode: city.countryCode,
          name: city.name,
          stateCode: city.stateCode,
        },
        label: city.name,
      }))
  }, [selectedCountry])

  const handleSelectedCountry = (option: Option) => {
    setSelectedCountry(option)
    setSelectedCity(null)
  }

  const handleSelectedCity = (option: CityOption) => {
    if (!option) return
    setSelectedCity(option)
    router.push(
      `/location/${encodeURIComponent(option.value.name)}/${option.value.latitude}/${option.value.longitude}`
    )
  }

  return (
    <div className="space-y-4">
      <div className="space-y-2">
        <div className="flex items-center space-x-3 text-white/80">
          <Globe className="h-5 w-5 text-white" />
          <label htmlFor="country">Country</label>
        </div>
        <Select
          inputId="country"
          instanceId="country-select"
          className="text-black"
          value={selectedCountry}
          onChange={handleSelectedCountry}
          options={countryOptions}
        />
      </div>

      {selectedCountry && (
        <div className="space-y-2">
          <div className="flex items-center space-x-3 text-white/80">
            <Globe className="h-5 w-5 text-white" />
            <label htmlFor="city">City</label>
          </div>
          <Select
            inputId="city"
            instanceId="city-select"
            className="text-black"
            value={selectedCity}
            onChange={handleSelectedCity}
            options={cityOptions}
            isDisabled={cityOptions.length === 0}
            placeholder={
              cityOptions.length === 0 ? 'No cities available' : 'Select a city...'
            }
          />
        </div>
      )}
    </div>
  )
}

export default CityPicker
