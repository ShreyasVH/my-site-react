import React, { Component } from 'react';

import Core from "./core";

import PogoUtils from '../../../../utils/pogo';
import Utils from '../../../../utils';
import Context from "../../../../utils/context";
import { FILTER_TYPE, BASE_FILTER_TYPE } from "../../../../constants";

export default class TypeCombinations extends Component {
    constructor(props) {
        super(props);

        this.state = {
            isLoaded: false,

        };
    }

    async componentDidMount() {
        Context.showLoader();
        const allPokemonsResponse = await PogoUtils.getAllPokemons();
        const allPokemons = allPokemonsResponse.data;

        const allTypesResponse = await PogoUtils.getAllTypes();
        const allTypes = allTypesResponse.data;

        const classifiedList = [];

        for (let i = 0; i < allTypes.length; i++) {
            classifiedList.push({
                types: [allTypes[i].name],
                mons: allPokemons.filter(mon => mon.types.length === 1 && mon.types[0] === allTypes[i].name)
            });
        }

        for (let i = 0; i < allTypes.length; i++) {
            for (let j = i + 1; j < allTypes.length; j++) {
                const types = [allTypes[i].name, allTypes[j].name];
                classifiedList.push({
                    types,
                    mons: allPokemons.filter(mon => mon.types.filter(it => types.includes(it)).length === 2)
                })
            }
        }

        this.setState({
            isLoaded: true,
            list: classifiedList
        });
        Context.hideLoader();
    }

    renderPage = () => {
        if (this.state.isLoaded) {
            return (
                <Core
                    {...this.state}
                />
            );
        }
    }

    render () {
        return (
            <div>
                {this.renderPage()}
            </div>
        );
    }
}
