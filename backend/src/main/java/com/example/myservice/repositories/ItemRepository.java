package com.example.myservice.repositories;

import com.example.myservice.models.Item;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.data.rest.core.annotation.RepositoryRestResource;

@RepositoryRestResource
public interface ItemRepository extends JpaRepository<Item, Long> {

    void deleteByName(@Param("name") String name);
 
}
