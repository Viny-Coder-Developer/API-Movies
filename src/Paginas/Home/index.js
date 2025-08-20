import { StatusBar } from 'expo-status-bar';
import { ScrollView, Text, View, FlatList } from 'react-native';
import Banner from '../../Componentes/Banner';
import Filmes from '../../data/movies';
import Cabecalho from '../../Componentes/Cabecalho';
import Pesquisa from '../../Componentes/Pesquisa';
import Cards from '../../Componentes/Cards';
import styles from "./style";
import { useState, useEffect } from 'react';

export default function Home() {

  const [movies, setMovies] = useState([]);

  useEffect(() => {//executa o que está aqui dentro sempre que o aplicativo foi indenizado, a requisição para api
    async function buscarFilmes() { //função assincrona não irá responder exatamente no ritmo

      const url = 'https://api.themoviedb.org/3/movie/top_rated?language=pt-br-US&page=1'; //link da url
      const options = { //parametros
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZTFhYThkMGFiYmIyMDE4NGQwYzI4OWYzY2Y3ZWNhNCIsIm5iZiI6MTc1NTAyMTQ4MS4xMjIsInN1YiI6IjY4OWI4MGE5OTE0Yzg1NDZhMThkYjQwOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4gPGhEsXy-LSFIDH1Lhzjx6eQO-JXguiN4Sg8MxnVSI'
        }
      };

      const response = await fetch(url, options)
      const data = await response.json();
      console.log(data);

      setMovies(data.results)

    }

    buscarFilmes();

  }, [])

  const [movies2, setMovies2] = useState([]);



  useEffect(() => {//executa o que está aqui dentro sempre que o aplicativo foi indenizado, a requisição para api
    async function buscarMaisFilmes() { //função assincrona não irá responder exatamente no ritmo

      const url = 'https://api.themoviedb.org/3/discover/movie?include_adult=false&include_video=false&language=en-US&page=1&sort_by=popularity.desc';
      const options = {
        method: 'GET',
        headers: {
          accept: 'application/json',
          Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwZTFhYThkMGFiYmIyMDE4NGQwYzI4OWYzY2Y3ZWNhNCIsIm5iZiI6MTc1NTAyMTQ4MS4xMjIsInN1YiI6IjY4OWI4MGE5OTE0Yzg1NDZhMThkYjQwOSIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.4gPGhEsXy-LSFIDH1Lhzjx6eQO-JXguiN4Sg8MxnVSI'
        }
      };

      const response = await fetch(url, options)
      const data = await response.json();
      console.log(data);

      setMovies2(data.results)

    }

    buscarMaisFilmes();

  }, [])




  return (
    <ScrollView style={styles.Scroll} showsVerticalScrollIndicator={false} contentContainerStyle={styles.scroll}>

      <View style={styles.container}>

        <Cabecalho></Cabecalho>
        <Pesquisa></Pesquisa>
        <Banner></Banner>

        <View style={{ width: '80%' }}>

          <FlatList
            horizontal={true}
            data={movies} //antes "Filmes"
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Cards ///antes "Cards"
                poster={item.poster_path}
                titulo={item.title}
                nota={item.vote_average}
              />
            )}
          />

        </View>

        <View style={{ width: '80%' }}>

          <FlatList
            horizontal={true}
            data={movies2} //antes "Filmes"
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <Cards ///antes "Cards"
                poster={item.poster_path}
                titulo={item.title}
                nota={item.vote_average}
              />
            )}
          />

        </View>

        <Text style={styles.autor}>Centro Paula Souza 2025 / @ Vinícius Novaes</Text>
        <Text style={styles.autor2}>Centro Paula Souza 2025 / @ Lorayne Yasmyn</Text>
        <Text style={styles.update}>Atualizado em 20/08/2025 </Text>

      </View>
    </ScrollView>
  );
};