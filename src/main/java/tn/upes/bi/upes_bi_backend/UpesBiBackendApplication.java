package tn.upes.bi.upes_bi_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.autoconfigure.domain.EntityScan;
import org.springframework.context.annotation.ComponentScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication
@ComponentScan(basePackages = "tn.upes.bi.upes_bi_backend")
@EntityScan("tn.upes.bi.upes_bi_backend.entity")
@EnableJpaRepositories("tn.upes.bi.upes_bi_backend.repository")
public class UpesBiBackendApplication {
    public static void main(String[] args) {
        SpringApplication.run(UpesBiBackendApplication.class, args);
    }
}