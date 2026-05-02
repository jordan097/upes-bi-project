package tn.upes.bi.upes_bi_backend.repository;

import tn.upes.bi.upes_bi_backend.entity.Salle;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SalleRepository extends JpaRepository<Salle, Long> {
    List<Salle> findByType(String type);
    List<Salle> findByBatiment(String batiment);
}