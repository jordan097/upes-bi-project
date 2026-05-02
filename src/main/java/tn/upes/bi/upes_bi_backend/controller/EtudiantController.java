package tn.upes.bi.upes_bi_backend.controller;

import tn.upes.bi.upes_bi_backend.entity.Etudiant;
import tn.upes.bi.upes_bi_backend.service.EtudiantService;
import org.springframework.web.bind.annotation.*;
import lombok.RequiredArgsConstructor;
import java.util.*;

@RestController
@RequestMapping("/api/etudiants")
@RequiredArgsConstructor
public class EtudiantController {
    private final EtudiantService service;

    @GetMapping
    public List<Etudiant> getAll() { return service.getAll(); }

    @GetMapping("/{id}")
    public Etudiant getById(@PathVariable Long id) {
        return service.getById(id).orElseThrow();
    }

    @GetMapping("/stats")
    public Map<String, Object> getStats() { return service.getStats(); }

    @GetMapping("/statut/{statut}")
    public List<Etudiant> getByStatut(@PathVariable String statut) {
        return service.getByStatut(statut);
    }

    @GetMapping("/niveau/{niveau}")
    public List<Etudiant> getByNiveau(@PathVariable String niveau) {
        return service.getByNiveau(niveau);
    }
}