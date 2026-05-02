package tn.upes.bi.upes_bi_backend.controller;

import tn.upes.bi.upes_bi_backend.entity.Enseignant;
import tn.upes.bi.upes_bi_backend.service.EnseignantService;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.*;

@RestController
@RequestMapping("/api/enseignants")
@RequiredArgsConstructor
public class EnseignantController {
    private final EnseignantService service;

    @GetMapping
    public List<Enseignant> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Enseignant getById(@PathVariable Long id) {
        return service.getById(id).orElseThrow();
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() { return service.getStats(); }

    @GetMapping("/departement/{dep}")
    public List<Enseignant> getByDepartement(@PathVariable String dep) {
        return service.getByDepartement(dep);
    }
}