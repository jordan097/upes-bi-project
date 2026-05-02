package tn.upes.bi.upes_bi_backend.controller;

import tn.upes.bi.upes_bi_backend.entity.Salle;
import tn.upes.bi.upes_bi_backend.service.SalleService;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.*;

@RestController
@RequestMapping("/api/salles")
@RequiredArgsConstructor
public class SalleController {
    private final SalleService service;

    @GetMapping
    public List<Salle> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Salle getById(@PathVariable Long id) {
        return service.getById(id).orElseThrow();
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() { return service.getStats(); }

    @GetMapping("/type/{type}")
    public List<Salle> getByType(@PathVariable String type) {
        return service.getByType(type);
    }
}