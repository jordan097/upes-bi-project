package tn.upes.bi.upes_bi_backend.service;

import tn.upes.bi.upes_bi_backend.entity.Salle;
import tn.upes.bi.upes_bi_backend.repository.SalleRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;

@Service
@RequiredArgsConstructor
public class SalleService {
    private final SalleRepository repo;

    public List<Salle> getAll() { return repo.findAll(); }
    public Optional<Salle> getById(Long id) { return repo.findById(id); }
    public List<Salle> getByType(String type) { return repo.findByType(type); }
    public List<Salle> getByBatiment(String batiment) { return repo.findByBatiment(batiment); }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", repo.count());
        stats.put("salles", repo.findAll());
        return stats;
    }
}