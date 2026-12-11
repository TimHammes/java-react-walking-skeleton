package com.example.myservice.controllers;

import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.myservice.repositories.ItemRepository;


@RequestMapping("/api/items")
@RestController
public class ItemController {

    private final ItemRepository itemRepository;

    public ItemController(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    @DeleteMapping("/search/deleteByName")
    @Transactional
    public ResponseEntity<Void> deleteByName(@RequestParam String name) {
        itemRepository.deleteByName(name);
        return ResponseEntity.noContent().build();
    }


}
