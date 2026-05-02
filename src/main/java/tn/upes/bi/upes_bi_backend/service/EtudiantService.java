package tn.upes.bi.upes_bi_backend.service;

import tn.upes.bi.upes_bi_backend.entity.Etudiant;
import tn.upes.bi.upes_bi_backend.repository.EtudiantRepository;
import org.springframework.stereotype.Service;
import lombok.RequiredArgsConstructor;
import java.util.*;

@Service
@RequiredArgsConstructor
public class EtudiantService {
    private final EtudiantRepository repo;

    public List<Etudiant> getAll() { return repo.findAll(); }
    public Optional<Etudiant> getById(Long id) { return repo.findById(id); }
    public List<Etudiant> getByStatut(String statut) { return repo.findByStatut(statut); }
    public List<Etudiant> getByFiliere(Long filiereId) { return repo.findByFiliereId(filiereId); }
    public List<Etudiant> getByNiveau(String niveau) { return repo.findByNiveau(niveau); }

    public Map<String, Object> getStats() {
        Map<String, Object> stats = new HashMap<>();
        stats.put("total", repo.count());
        stats.put("parStatut", repo.countByStatut());
        stats.put("parFiliere", repo.countByFiliere());
        stats.put("parAnnee", repo.countByAnneeInscription());
        return stats;
    }
}