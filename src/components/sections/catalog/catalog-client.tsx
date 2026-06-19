"use client";

import { useMemo, useState } from "react";

import { CatalogFilters } from "./catalog-filters";
import { CatalogGrid } from "./catalog-grid";

type Props = {
  properties: any[];
};

export function CatalogClient({
  properties,
}: Props) {
  const [search, setSearch] = useState("");

  const [deal, setDeal] = useState("Все");

  const [type, setType] = useState("Все");

  const [district, setDistrict] =
    useState("Все");

  const [rooms, setRooms] = useState("Все");

  const [maxPrice, setMaxPrice] =
    useState(50000000);

  const filteredProperties = useMemo(() => {
    return properties.filter((property) => {
      const matchesSearch =
        property.title
          ?.toLowerCase()
          .includes(search.toLowerCase());

      const matchesDeal =
        deal === "Все" ||
        property.deal === deal;

      const matchesType =
        type === "Все" ||
        property.type === type;

      const matchesDistrict =
        district === "Все" ||
        property.district === district;

      const matchesRooms =
        rooms === "Все" ||
        property.rooms === Number(rooms);

      const matchesPrice =
        property.price <= maxPrice;

      return (
        matchesSearch &&
        matchesDeal &&
        matchesType &&
        matchesDistrict &&
        matchesRooms &&
        matchesPrice
      );
    });
  }, [
    properties,
    search,
    deal,
    type,
    district,
    rooms,
    maxPrice,
  ]);

  return (
    <>
      <CatalogFilters
        search={search}
        setSearch={setSearch}
        deal={deal}
        setDeal={setDeal}
        type={type}
        setType={setType}
        district={district}
        setDistrict={setDistrict}
        rooms={rooms}
        setRooms={setRooms}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
      />

      <CatalogGrid
        properties={filteredProperties}
      />
    </>
  );
}