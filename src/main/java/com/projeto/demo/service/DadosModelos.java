package com.projeto.demo.service;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.projeto.demo.model.Modelo;

import java.util.List;
@JsonIgnoreProperties(ignoreUnknown = true)
public record DadosModelos(List<Modelo> modelos) {
}
