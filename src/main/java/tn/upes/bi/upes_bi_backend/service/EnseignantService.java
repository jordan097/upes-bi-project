package tn.upes.bi.upes_bi_backend.service;

import tn.upes.bi.upes_bi_backend.entity.Enseignant;
import tn.upes.bi.upes_bi_backend.repository.EnseignantRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;

@Service
@RequiredArgsConstructor
public class EnseignantService {
    private final EnseignantRepository repo;

    public List<Enseignant> getAll() { return repo.findAll(); }
    public Optional<Enseignant> getById(Long id) { return repo.findById(id); }
    public List<Enseignant> getByStatut(String statut) { return repo.findByStatut(statut); }
    public List<Enseignant> getByDepartement(String dep) { return repo.findByDepartement(dep); }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", repo.count());
        stats.put("parGrade", repo.countByGrade());
        stats.put("parDepartement", repo.countByDepartement());
        return stats;
    }
}