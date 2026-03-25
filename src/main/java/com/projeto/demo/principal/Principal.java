package com.projeto.demo.principal;

import com.projeto.demo.model.Marca;
import com.projeto.demo.model.Veiculo;
import com.projeto.demo.service.*;

import java.util.Arrays;
import java.util.List;
import java.util.Scanner;

public class Principal {
    Scanner leitura = new Scanner(System.in);
    String urlInicio = "https://parallelum.com.br/fipe/api/v1/";
    private ConsumoApi consumo = new ConsumoApi();
    private ConverteDados conversor = new ConverteDados();
    public void exibeMenu(){
        System.out.println("""
            **** OPÇÕES ****
            Carro
            Moto
            Caminhão
            Digite uma opção:
            """);
        String tipo = leitura.nextLine().toLowerCase();
        String endereco = urlInicio + tipo + "s/marcas";
        String json = consumo.obterDados(endereco);
        System.out.println(json);
        List<Marca> marcas = Arrays.asList(conversor.obterDados(json, Marca[].class));
        marcas.forEach(m -> System.out.println(m.codigo() + " - " +m.nome()));
        System.out.println("Digite o codigo da marca.");
        String marca = leitura.nextLine();
        String endereco1 = urlInicio + tipo + "s/marcas/" + marca + "/modelos";
        String json1 = consumo.obterDados(endereco1);
        DadosModelos dados = conversor.obterDados(json1, DadosModelos.class);
        dados.modelos().forEach(m ->
                        System.out.println("Cód: " + m.codigo() + " Descrição: " + m.nome()));
        dados.modelos().stream()
                .map(m -> "Cód: " + m.codigo() + " Descrição: " + m.nome())
                .forEach(System.out::println);
        System.out.println("Digite um trecho do nome: ");
        String nome = leitura.nextLine().toLowerCase();
        dados.modelos().stream()
                .filter(m -> m.nome().toLowerCase().contains(nome))
                .map(m-> "Cód: "+ m.codigo() + " Descrição: "+ m.nome()).forEach(System.out::println);

        System.out.println("Digite o código do carro que deseja ver o preço: ");
        Integer veiculo = leitura.nextInt();
        String endereco2 = urlInicio + tipo + "s/marcas/" + marca + "/modelos/"+ veiculo + "/anos";
        String json2 = consumo.obterDados(endereco2);
        List<Ano> anos = Arrays.asList(
                conversor.obterDados(json2, Ano[].class));
        anos.forEach(a -> {
            String enderecoFinal = urlInicio + tipo + "s/marcas/" + marca +
                    "/modelos/" + veiculo + "/anos/" + a.codigo();

            String jsonFinal = consumo.obterDados(enderecoFinal);

            Veiculo v = conversor.obterDados(jsonFinal, Veiculo.class);

            System.out.println(v);});

    }
}
