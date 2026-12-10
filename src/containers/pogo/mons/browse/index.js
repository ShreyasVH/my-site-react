import React, { Component } from 'react';

import BrowseCore from "./core";

import PogoUtils from '../../../../utils/pogo';
import Utils from '../../../../utils';
import Context from "../../../../utils/context";
import { FILTER_TYPE, BASE_FILTER_TYPE } from "../../../../constants";

export default class Browse extends Component {
    constructor(props) {
        super(props);

        let urlParams = Utils.getUrlParams();
        this.state = {
            isLoaded: false,
            forms: [],
            totalCount: 0,
            offset: 0,
            count: 24,
            isFilterOpen: false,
            selectedFilters: {
            },
            selectedFiltersTemp: urlParams
        };
    }

    async componentDidMount() {
        Context.showLoader();
        const allRegionsResponse = await PogoUtils.getAllRegions();
        const allRegions = allRegionsResponse.data;

        const allTypesResponse = await PogoUtils.getAllTypes();
        const allTypes = allTypesResponse.data;

        let filterOptions = {
            regionId: {
                displayName: 'Region',
                type: FILTER_TYPE.CHECKBOX,
                baseType: BASE_FILTER_TYPE.AND,
                values: allRegions.map(region => ({
                    id: JSON.stringify(region.id),
                    name: region.name
                }))
            },
            typeId: {
                displayName: 'Type',
                type: FILTER_TYPE.CHECKBOX,
                baseType: BASE_FILTER_TYPE.AND,
                values: allTypes.map(type => ({
                    id: JSON.stringify(type.id),
                    name: type.name
                }))
            },
        };


        await this.loadMons(0, true);

        this.setState({
            isLoaded: true,
            filterOptions
        });
    }

    loadMons = async (offset, replaceData) => {
        Context.showLoader();

        if (offset === 0 || offset < this.state.totalCount) {

            let payload = {
                offset,
                filters: {}
            };

            for (const [key, list] of Object.entries(this.state.selectedFiltersTemp)) {
                payload.filters[key] = list;
            }

            payload.sortMap = {
                number: 'Asc'
            };

            const filterResponse = await PogoUtils.getMonsWithFilter(payload);
            let updatedState = Utils.copyObject(this.state);

            const mons = filterResponse.data.list;

            if (replaceData) {
                updatedState.mons = mons;
            } else {
                updatedState.mons = updatedState.mons.concat(mons);
            }
            updatedState.offset = offset;
            updatedState.totalCount = filterResponse.data.totalCount;
            updatedState.selectedFilters = this.state.selectedFiltersTemp;
            updatedState.isFilterOpen = false;

            this.setState(updatedState);

            this.updateUrl();
        }

        Context.hideLoader();
    }

    handleScroll = async () => {
        await this.loadMons(this.state.offset + (this.state.count), false);
    }

    handleEditClick = (id) => {
        // this.props.history.push('/pogo/forms/update?id=' + id);
    }

    openFilter = (event) => {
        event.preventDefault();
        console.log(this.state.selectedFilters);
        this.setState({
            isFilterOpen: true,
            selectedFiltersTemp: this.state.selectedFilters
        })
    };

    closeFilter = (event) => {
        event.preventDefault();
        this.setState({
            isFilterOpen: false
        })
    };

    handleEvent = event => {
        const target = event.target;
        let tempFilters = Utils.copyObject(this.state.selectedFiltersTemp);

        switch (event.target.dataset.type) {
            case FILTER_TYPE.CHECKBOX: {
                let key = target.dataset['key'];
                let id = target.dataset['id'];
                let checked = target.checked;

                if (checked) {
                    if (!tempFilters.hasOwnProperty(key)) {
                        tempFilters[key] = [];
                    }
                    tempFilters[key].push(id);
                } else {
                    let index = tempFilters[key].indexOf(id);
                    tempFilters[key].splice(index, 1);
                }
                this.setState({
                    selectedFiltersTemp: tempFilters
                });
            }
                break;
            case FILTER_TYPE.RADIO: {
                let key = target.dataset['key'];
                let id = target.dataset['id'];

                tempFilters[key] = id;
                this.setState({
                    selectedFiltersTemp: tempFilters
                });
            }
                break;
            case FILTER_TYPE.RANGE: {
                console.log(target.dataset);
                let key = target.dataset['key'];
                let type = target.dataset['rangetype'];
                if (!tempFilters.hasOwnProperty(key)) {
                    tempFilters[key] = {};
                }
                tempFilters[key][type] = target.value;
                this.setState({
                    selectedFiltersTemp: tempFilters
                });
            }
                break;
        }
    };

    applyFilters = async () => {
        await this.loadMons(this.state.offset, true);
    };

    updateUrl = () => {
        let url = Utils.paramsToUrl(this.state.selectedFiltersTemp, {});
        if (url !== decodeURI(location.pathname + location.search)) {
            history.pushState(null, "Browse with filters", url);
        }
    };

    renderPage = () => {
        if (this.state.isLoaded) {
            return (
                <BrowseCore
                    {...this.state}
                    onScroll={this.handleScroll}
                    onEditClick={this.handleEditClick}
                    onFilterOpen={this.openFilter}
                    onFilterClose={this.closeFilter}
                    onEvent={this.handleEvent}
                    onFilterApply={this.applyFilters}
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
