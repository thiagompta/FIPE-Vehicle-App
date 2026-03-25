package com.projeto.demo.service;
import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.projeto.demo.model.Modelo;
import com.projeto.demo.model.Veiculo;

import java.util.List;
@JsonIgnoreProperties(ignoreUnknown = true)
public record DadosVeiculos (List<Veiculo> veiculos) {
}
