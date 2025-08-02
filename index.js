import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.js";
import db from "./_db.js"

//typeDefs -- deffinitions of types of data available for query on graph
//schema= combination of types thier relationships to other types and type of queries on them(describes shape of graph and data available on it)
// similar to data stored on database
//resolvers -- handle request and return response

const resolvers = {
    Query: {
        reviews() {
            return db.reviews
        },
        games() { return db.games },
        authors() {  return db.authors },
        review(_, args) {
            return db.reviews.find((review) => review.id === args.id)
        },
        game(_, args) { 
            return db.games.find((game) => game.id === args.id)
        },
        author(_, args) {
            return db.authors.find((author) => author.id === args.id)
        },
    },
    Game: {
        reviews(parent) {
            return db.reviews.filter((review) => review.game_id === parent.id)
        }
    },
    Review: {
        game(parent) {
             return db.games.find((game) => game.id === parent.game_id)
        },

        author(parent) {
             return db.authors.find((author) => author.id === parent.author_id)
        }
    },
    Author: {
        reviews(parent) {
             return db.reviews.filter((review) => review.author_id === parent.id)
        }
    },
    Mutation: {
        deleteGame(_, args) {
            db.games = db.games.filter((game) => game.id !== args.id)
            return db.games
        },
        addGame(_, args) {
            let game = {
                ...args.game,
                id: Math.floor(Math.random() * 1000).toString()
            }
            db.games.push(game)
            return game
        },
        updateGame(_, args) {
            db.games = db.games.map(game => {
                return game.id === args.id ? {...game, ...args.edits} : game
            })
            return db.games.find((game) => game.id === args.id)
        }
    }
}

const server = new ApolloServer({
    typeDefs,
    resolvers
})

const { url  } = await startStandaloneServer(server, {
    listen: { port: 4000 }
})

console.log("Server ready at port", 4000)
console.log(url)